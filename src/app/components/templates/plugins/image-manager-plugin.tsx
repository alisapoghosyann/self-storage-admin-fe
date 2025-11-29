// components/plugins/ImageManagerPlugin.tsx
import { useLexicalComposerContext } from '@lexical/react/LexicalComposerContext';
import { $getRoot, $createParagraphNode } from 'lexical';
import { $createImageNode } from '../nodes/image-node';
import { useState } from 'react';

export const ImageManagerPlugin = () => {
  const [editor] = useLexicalComposerContext();
  const [images, setImages] = useState<
    Array<{ src: string; altText: string; variable?: string }>
  >([]);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = () => {
          const src = reader.result as string;
          const altText = file.name;
          const variable = `{{Image_${images.length + 1}}}`;
          setImages((prev) => [...prev, { src, altText, variable }]);

          editor.update(() => {
            const imageNode = $createImageNode(src, altText, variable);
            const root = $getRoot();
            const paragraph = $createParagraphNode();
            paragraph.append(imageNode);
            root.append(paragraph);
          });
        };
        reader.readAsDataURL(file);
      });
    }
  };

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        multiple
        onChange={handleImageUpload}
      />
      <div>
        {images.map((image, index) => (
          <div key={index}>
            <img
              src={image.src}
              alt={image.altText}
              style={{ maxWidth: '100px' }}
            />
            <span>{image.variable}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
