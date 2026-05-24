import { samplePrompts } from '@/lib/sample-prompts';

export default function PromptsPage() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Prompt Library</h1>

      <div className="space-y-4">
        {samplePrompts.map((prompt) => (
          <div key={prompt.id} className="border rounded-lg p-4 hover:bg-gray-50">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-xl font-semibold">{prompt.title}</h2>
                <p className="text-sm text-gray-500 mt-1">
                  {prompt.category} • {prompt.tags.join(', ')}
                </p>
              </div>
              {prompt.isFavorite && (
                <span className="text-yellow-500">★</span>
              )}
            </div>
            <pre className="mt-3 text-sm bg-gray-100 p-3 rounded overflow-x-auto">
              {prompt.content}
            </pre>
          </div>
        ))}
      </div>
    </div>
  );
}
