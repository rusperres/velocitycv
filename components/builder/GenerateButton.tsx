import Button from "../ui/Button";

type Props = {
  loading: boolean;
  onClick: () => void;
};

export default function GenerateButton({ loading, onClick }: Props) {
  return (
    <Button
      onClick={onClick}
      disabled={loading}
      className="w-full bg-black text-white py-3 rounded-xl hover:opacity-90 disabled:opacity-50"
    >
      {loading ? "Generating..." : "Generate Resume"}
    </Button>
  );
}