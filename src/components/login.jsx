import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  qrLoginStart,
  qrLoginSuccess,
  qrLoginFailure,
  clearQrError,
  clearError
} from '../redux/auth/authSlice';
import { 
  useGenerateQRCodeMutation, 
  useVerifyQRCodeMutation 
} from '../redux/auth/authApi';
import { useNavigate } from 'react-router-dom';
import SimpleQRCode from './SimpleQRCode';

const Login = () => {
  const [qrSession, setQrSession] = useState('');
  const [pollingInterval, setPollingInterval] = useState(null);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error, isAuthenticated, qrLoading, qrError } = useSelector(state => state.auth);
  const [generateQRCode] = useGenerateQRCodeMutation();
  const [verifyQRCode] = useVerifyQRCodeMutation();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    handleOpenQRLogin();
    
    return () => {
      if (pollingInterval) {
        clearInterval(pollingInterval);
      }
      dispatch(clearError());
      dispatch(clearQrError());
    };
  }, []);

  const handleOpenQRLogin = async () => {
    try {
      dispatch(qrLoginStart());
      
      console.log('Generating QR code...');
      const response = await generateQRCode().unwrap();
      console.log('QR code response:', response);
      
      if (response.error === 0) {
        setQrSession(response.data.session_id);
        
        const interval = setInterval(async () => {
          try {
            const statusResponse = await verifyQRCode({ 
              session_id: response.data.session_id 
            }).unwrap();
            
            if (statusResponse.error === 0) {
              if (statusResponse.data.status === 'scanned') {
                console.log('QR code đã được quét');
              } else if (statusResponse.data.status === 'confirmed') {
                clearInterval(interval);
                setPollingInterval(null);
                dispatch(qrLoginSuccess({
                  user: statusResponse.data.user,
                  token: statusResponse.data.access_token
                }));
                navigate('/');
              }
            }
          } catch (err) {
            console.error('Error checking QR status:', err);
          }
        }, 3000);
        
        setPollingInterval(interval);
        
        setTimeout(() => {
          if (!isAuthenticated) {
            clearInterval(interval);
            setPollingInterval(null);
            handleOpenQRLogin();
          }
        }, 60000);
      } else {
        dispatch(qrLoginFailure(response.message || 'Lỗi tạo mã QR'));
      }
    } catch (err) {
      console.error('QR generation error details:', err);
      dispatch(qrLoginFailure(
        err.data?.message || 
        err.error?.data?.message || 
        'Lỗi tạo mã QR, vui lòng thử lại sau'
      ));
    }
  };

  const handleRefreshQR = () => {
    if (pollingInterval) {
      clearInterval(pollingInterval);
      setPollingInterval(null);
    }
    handleOpenQRLogin();
  };

  return (
    <div className="w-full h-screen flex justify-center items-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl mb-6 text-center font-bold">Đăng nhập Zalo</h2>
        
        {qrError && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded text-sm">
            {qrError}
          </div>
        )}
        
        <p className="text-gray-600 text-sm mb-4 text-center">
          Mở ứng dụng Zalo, chọn "Quét mã" và quét mã bên dưới để đăng nhập
        </p>
        
        <div className="flex justify-center mb-4">
          <SimpleQRCode value={qrSession} size={200} />
        </div>
        
        <div className="text-center text-sm text-gray-500 mb-4">
          Mã QR sẽ tự động làm mới sau 60 giây
        </div>
        
        <div className="flex justify-center mb-4">
          <button
            type="button"
            className="text-blue-500 hover:text-blue-700 px-4 py-2"
            onClick={handleRefreshQR}
            disabled={qrLoading}
          >
            {qrLoading ? 'Đang tạo...' : 'Làm mới mã'}
          </button>
        </div>
        
        <div className="mt-6 text-center text-sm text-gray-500">
          Bằng việc đăng nhập, bạn đồng ý với Điều khoản sử dụng và Chính sách bảo mật của Zalo
        </div>
      </div>
    </div>
  );
};

export default Login;