import { useState, useEffect } from 'react';
import { tagsApi } from '../utils/api.js';

export const TagEditor = ({ taskId, onTagsChange }) => {
  const [allTags, setAllTags] = useState([]);
  const [taskTags, setTaskTags] = useState([]);
  const [isAddingTag, setIsAddingTag] = useState(false);
  const [newTagName, setNewTagName] = useState('');
  const [newTagColor, setNewTagColor] = useState('#628EF1');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTags();
  }, [taskId]);

  const loadTags = async () => {
    try {
      setLoading(true);
      const [allTagsRes, taskTagsRes] = await Promise.all([
        tagsApi.getAll(),
        tagsApi.getByTask(taskId)
      ]);
      setAllTags(allTagsRes.data || []);
      setTaskTags(taskTagsRes.data || []);
    } catch (error) {
      console.error('Failed to load tags:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTag = async () => {
    if (!newTagName.trim()) return;
    
    try {
      const response = await tagsApi.create({
        name: newTagName,
        color: newTagColor
      });
      const newTag = response.data;
      setAllTags([...allTags, newTag]);
      setNewTagName('');
      setIsAddingTag(false);
    } catch (error) {
      console.error('Failed to create tag:', error);
    }
  };

  const handleToggleTag = async (tag) => {
    const isSelected = taskTags.some(t => t.id === tag.id);
    
    try {
      if (isSelected) {
        await tagsApi.removeFromTask(taskId, tag.id);
        setTaskTags(taskTags.filter(t => t.id !== tag.id));
      } else {
        await tagsApi.addToTask(taskId, tag.id);
        setTaskTags([...taskTags, tag]);
      }
      onTagsChange?.([...taskTags]);
    } catch (error) {
      console.error('Failed to update task tags:', error);
    }
  };

  if (loading) return <div className="text-dark-text-secondary text-sm">Loading tags...</div>;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-dark-text-primary">Tags</label>
        <button
          onClick={() => setIsAddingTag(!isAddingTag)}
          className="text-xs px-2 py-1 bg-dark-bg border border-dark-border rounded hover:bg-dark-border transition-colors text-dark-text-secondary"
        >
          + New Tag
        </button>
      </div>

      {isAddingTag && (
        <div className="space-y-2 p-3 bg-dark-elevated rounded border border-dark-border">
          <input
            type="text"
            placeholder="Tag name (e.g., research, admin)"
            value={newTagName}
            onChange={(e) => setNewTagName(e.target.value)}
            className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded text-dark-text-primary placeholder-dark-text-muted focus:outline-none focus:border-blue-500"
          />
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={newTagColor}
              onChange={(e) => setNewTagColor(e.target.value)}
              className="w-12 h-8 rounded cursor-pointer"
            />
            <button
              onClick={handleCreateTag}
              className="flex-1 px-3 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors text-sm font-medium"
            >
              Create Tag
            </button>
            <button
              onClick={() => setIsAddingTag(false)}
              className="px-3 py-2 bg-dark-bg border border-dark-border rounded hover:bg-dark-border transition-colors text-sm text-dark-text-secondary"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {allTags.length > 0 ? (
        <div className="flex flex-wrap gap-2">
          {allTags.map(tag => {
            const isSelected = taskTags.some(t => t.id === tag.id);
            return (
              <button
                key={tag.id}
                onClick={() => handleToggleTag(tag)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                  isSelected
                    ? 'ring-2'
                    : 'opacity-60 hover:opacity-100'
                }`}
                style={{
                  backgroundColor: `${tag.color}20`,
                  color: tag.color,
                  borderColor: isSelected ? tag.color : 'transparent',
                  ringColor: tag.color
                }}
              >
                {tag.name}
              </button>
            );
          })}
        </div>
      ) : (
        <p className="text-sm text-dark-text-muted">No tags yet. Create one to get started!</p>
      )}
    </div>
  );
};
