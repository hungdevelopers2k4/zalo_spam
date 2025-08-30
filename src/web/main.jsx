
const Main = () => {
  const textareaRef = useRef(null);
  const fileInputRef = useRef(null);
  const [selectedImages, setSelectedImages] = useState([]);

  const autoResizeTextarea = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      const newHeight = Math.min(textarea.scrollHeight, 720);
      textarea.style.height = newHeight + 'px';
      textarea.style.overflowY = textarea.scrollHeight > 720 ? 'auto' : 'hidden';
    }
  };
  const handleImageIconClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageUpload = (event) => {
    const files = event.target.files;
    
    if (files.length + selectedImages.length > 20) {
      alert(`Bạn chỉ có thể tải lên tối đa 20 ảnh. Hiện tại bạn đã chọn ${files.length} ảnh nhưng đã có ${selectedImages.length} ảnh được chọn trước đó.`);
      return;
    }

    const newImages = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          newImages.push({
            id: Date.now() + i, // Tạo ID duy nhất
            file: file,
            url: e.target.result
          });
          
          // Khi đã đọc xong tất cả ảnh, cập nhật state
          if (newImages.length === files.length) {
            setSelectedImages(prev => [...prev, ...newImages]);
          }
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const removeImage = (id) => {
    setSelectedImages(prev => prev.filter(img => img.id !== id));
  };

  useEffect(() => {
    autoResizeTextarea();
    
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.addEventListener('input', autoResizeTextarea);
      return () => {
        textarea.removeEventListener('input', autoResizeTextarea);
      };
    }
  }, []);

  return (
    <main className="grid container grid-cols-3 w-full h-screen">
      
      <div className="col-span-2 bg-gray-400 p-4">Cột 2</div>
    </main>
  );
};

export default Main;