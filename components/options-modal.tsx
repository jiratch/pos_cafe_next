type Props = {
  name: string;
  size: string[];
  sweetness: string[];
  type: string[];
};

export default function OptionModal({
  onClose,
  ...props
}: Props & { onClose: () => void }) {
  const { name, size, sweetness, type } = props;
  return (
    <>
      <button onClick={onClose}>ยกเลิก</button>
    </>
  );
}
