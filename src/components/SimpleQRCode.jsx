const SimpleQRCode = ({ value, size = 200 }) => {
  if (!value) {
    return (
      <div className="w-50 h-50 flex items-center justify-center bg-gray-100">
        <span className="text-gray-400">Đang tạo mã QR...</span>
      </div>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <rect x="0" y="0" width="100" height="100" fill="white" />
      <text x="50" y="50" textAnchor="middle" dominantBaseline="middle" fontSize="8">
        Quét mã QR bằng Zalo
      </text>
      <text x="50" y="65" textAnchor="middle" dominantBaseline="middle" fontSize="5">
        để đăng nhập
      </text>
      <rect x="10" y="10" width="15" height="15" fill="black" />
      <rect x="10" y="75" width="15" height="15" fill="black" />
      <rect x="75" y="10" width="15" height="15" fill="black" />
    </svg>
  );
};

export default SimpleQRCode;