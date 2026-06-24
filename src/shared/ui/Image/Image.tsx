import {
  DetailedHTMLProps,
  ImgHTMLAttributes,
  ReactNode,
  SyntheticEvent,
  useState
} from 'react';

interface ImageProps extends DetailedHTMLProps<
  ImgHTMLAttributes<HTMLImageElement>,
  HTMLImageElement
> {
  error?: ReactNode;
}

export const Image = (imageProps: ImageProps) => {
  const { alt = '', error, onError, ...props } = imageProps;
  const [hasError, setHasError] = useState(false);

  const handleError = error
    ? (event: SyntheticEvent<HTMLImageElement, Event>) => {
        onError?.(event);
        setHasError(true);
      }
    : onError;

  if (hasError && error) {
    return error;
  }

  return <img {...props} alt={alt} onError={handleError} />;
};
