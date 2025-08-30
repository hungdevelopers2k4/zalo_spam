import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  qrLoginStart,
  qrLoginSuccess,
  qrLoginFailure,
  clearQrError
} from '../redux/auth/authSlice';
import { 
  useGenerateQRCodeMutation, 
  useVerifyQRCodeMutation 
} from '../redux/auth/authApi';
import SimpleQRCode from './SimpleQRCode';

const QRLoginModal = ({ isOpen, onClose }) => {
  const [qrSession, setQrSession] = useState('');
  const [pollingInterval, setPollingInterval] = useState(null);
  
  const dispatch = useDispatch();
  const { qrLoading, qrError } = useSelector(state => state.auth);
  const [generateQRCode] = useGenerateQRCodeMutation();
  const [verifyQRCode] = useVerifyQRCodeMutation();

  useEffect(() => {
    if (isOpen) {
      handleOpenQRLogin();
    } else {
      if (pollingInterval) {
        clearInterval(pollingInterval);
        setPollingInterval(null);
      }
      setQrSession('');
      dispatch(clearQrError());
    }
    
    return () => {
      if (pollingInterval) {
        clearInterval(pollingInterval);
      }
    };
  }, [isOpen]);

  const handleOpenQRLogin = async () => {
    try {
      dispatch(qrLoginStart());
      
      console.log('Generating QR code for modal...');
      const response = await generateQRCode().unwrap();
      console.log('QR code modal response:', response);
      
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
                onClose();
              }
            }
          } catch (err) {
            console.error('Error checking QR status:', err);
          }
        }, 3000);
        
        setPollingInterval(interval);
        
        setTimeout(() => {
          if (isOpen) {
            clearInterval(interval);
            setPollingInterval(null);
            onClose();
            dispatch(qrLoginFailure('Mã QR đã hết hạn, vui lòng thử lại'));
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

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full">
        <h3 className="text-xl font-bold mb-4 text-center">Đăng nhập bằng mã QR</h3>
        
        {qrError && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded text-sm">
            {qrError}
          </div>
        )}
        
        <p className="text-gray-600 text-sm mb-4 text-center">
          Mở ứng dụng Zalo, chọn "Quét mã" và quét mã bên dưới
        </p>
        
        <div className="flex justify-center mb-4">
          <SimpleQRCode value={qrSession} size={200} />
        </div>
        
        <div className="text-center text-sm text-gray-500 mb-4">
          Mã QR sẽ tự động làm mới sau 60 giây
        </div>
        
        <div className="flex justify-between">
          <button
            type="button"
            className="text-gray-500 hover:text-gray-700 px-4 py-2"
            onClick={onClose}
          >
            Hủy
          </button>
          <button
            type="button"
            className="text-blue-500 hover:text-blue-700 px-4 py-2"
            onClick={handleRefreshQR}
            disabled={qrLoading}
          >
            {qrLoading ? 'Đang tạo...' : 'Làm mới mã'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default QRLoginModal;