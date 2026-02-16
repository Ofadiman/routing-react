export function Spinner() {
  return (
    <div
      data-test-id="spinner"
      className="flex items-center justify-center p-4"
    >
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-gray-600" />
    </div>
  );
}
