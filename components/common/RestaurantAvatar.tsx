import { Avatar } from "@heroui/avatar";

interface Props {
  restaurantId: string;
  name: string;
  size?: number;
  className?: string;
}

export const RestaurantAvatar = ({
  restaurantId,
  name,
  size = 48,
  className,
}: Props) => {
  return (
    <Avatar
      src={`${process.env.NEXT_PUBLIC_CDN_URL}/restaurants/${restaurantId}/logo.jpg`}
      name={name}
      className={`${className} border border-default rounded-full bg-primary text-background`}
      showFallback
      style={{ width: size, height: size }}
    />
  );
};
