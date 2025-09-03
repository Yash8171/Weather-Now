export default function LoadingSpinner() {
  return (
    <div className="flex flex-col items-center mt-4">
      <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-2">Fetching weather...</p>
    </div>
  );
}
