import { useEffect, useState } from 'react';

export default function TopicForm({
  onSubmit,
  initialData = {},
  submitLabel = 'Add Topic',
  isSubmitting = false,
}) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (initialData?.title !== undefined) setTitle(initialData.title);
    if (initialData?.description !== undefined) setDescription(initialData.description);
  }, [initialData?.title, initialData?.description]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await onSubmit({ title, description });
      setTitle('');
      setDescription('');
    } catch {
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="form-control w-full">
        <span className="label-text font-semibold">Topic Title</span>
        <input
          type="text"
          placeholder="e.g. Artificial Intelligence"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input input-bordered w-full mt-4 mb-4"
          required
          aria-label="Topic title"
          aria-required="true"
        />
      </label>
      <label className="form-control w-full">
        <span className="label-text font-semibold">Topic Description</span>
        <textarea
          placeholder="What should go into this topic?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="textarea textarea-bordered w-full mt-4"
          required
          aria-label="Topic description"
          aria-required="true"
          rows={4}
        />
      </label>
      <button
        type="submit"
        className="btn btn-primary w-full mt-6"
        aria-label={submitLabel}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
}
