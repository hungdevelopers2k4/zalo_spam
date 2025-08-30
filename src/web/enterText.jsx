import { useEffect, useRef, useState } from "react";

const EnterText = () => {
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
        // Tạo ID duy nhất bằng timestamp + index + random string
        const uniqueId = Date.now() + i + Math.random().toString(36).substr(2, 9);
        const url = URL.createObjectURL(file);
        newImages.push({
          id: uniqueId,
          file: file,
          url: url
        });
      }
    }
    
    setSelectedImages(prev => [...prev, ...newImages]);
  };

  const removeImage = (id) => {
    // Giải phóng URL trước khi xóa ảnh
    const imageToRemove = selectedImages.find(img => img.id === id);
    if (imageToRemove) {
      URL.revokeObjectURL(imageToRemove.url);
    }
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

  // Cleanup: giải phóng tất cả URL khi component unmount
  useEffect(() => {
    return () => {
      selectedImages.forEach(image => {
        URL.revokeObjectURL(image.url);
      });
    };
  }, [selectedImages]);

  return (
    <div className="col-span-1 p-2 border-r-2 border-black">
      <div className="flex flex-col mb-4 text-2xl">
        <label htmlFor="message" className="block mb-2">Nhập văn bản cần gửi</label>
        <textarea 
          ref={textareaRef}
          id="message"
          name="message" 
          className="border-black border-2 w-full p-2 resize-none overflow-hidden min-h-[120px] max-h-[720px]"
          placeholder="Nhập nội dung của bạn..."
        ></textarea>
      </div>   
      
      <div className="flex items-center text-2xl gap-2 mb-4">
        <label htmlFor="image" className="block mb-2">Hình ảnh (không bắt buộc)</label>
        <i 
          className="fa-solid fa-image mb-2 cursor-pointer"
          onClick={handleImageIconClick}
        ></i>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleImageUpload}
          className="hidden"
          multiple
          accept="image/*"
        />
      </div>
      
      {selectedImages.length > 0 && (
        <div className="mb-4">
          <p className="text-gray-600 text-2xl mb-2">
            Đã chọn {selectedImages.length}/20 ảnh
          </p>
          <div className="grid grid-cols-4 gap-2">
            {selectedImages.map((image) => (
              <div key={image.id} className="relative">
                <img 
                  src={image.url} 
                  alt="Preview" 
                  className="w-full h-20 object-cover rounded border"
                />
                <button
                  onClick={() => removeImage(image.id)}
                  className="absolute top-0 right-0 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
          <div>
            <i class="fa-solid fa-paper-plane"></i>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnterText;