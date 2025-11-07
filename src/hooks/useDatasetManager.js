// src/hooks/useDatasetManager.js
import { useReducer, useEffect } from 'react';

// Factory function to generate fresh config with unique timestamps
const createDefaultConfig = () => {
  const now = () => new Date().toISOString();
  return {
    activeDatasetIndex: 0,
    aiModel: 'Kimi K2 Instructor',
    temperature: 0.7,
    processingMode: 'Interactive',
    theme: 'light',
    costTracking: {
      totalTokensUsed: 0,
      totalCost: 0,
      sessionsRun: 0
    },
    datasets: [
      {
        id: 'dataset-marketing',
        name: 'Marketing Materials',
        description: 'Brand guides, campaigns, ad copy',
        documents: [],
        createdAt: now(),
        lastModified: now()
      },
      {
        id: 'dataset-technical',
        name: 'Technical Docs',
        description: 'API specs, development guides',
        documents: [],
        createdAt: now(),
        lastModified: now()
      },
      {
        id: 'dataset-business',
        name: 'Business Operations',
        description: 'Processes, templates, forms',
        documents: [],
        createdAt: now(),
        lastModified: now()
      }
    ]
  };
};

function datasetReducer(state, action) {
  // (Reducer logic remains exactly as before — no changes needed here)
  switch (action.type) {
    case 'SET_ACTIVE_DATASET':
      return { ...state, activeDatasetIndex: action.payload };

    case 'UPDATE_DATASET': {
      const { index, updates } = action.payload;
      const updatedDatasets = state.datasets.map((dataset, i) =>
        i === index ? { ...dataset, ...updates, lastModified: new Date().toISOString() } : dataset
      );
      return { ...state, datasets: updatedDatasets };
    }

    case 'ADD_DOCUMENT': {
      const { datasetIndex, document } = action.payload;
      const updatedDatasets = state.datasets.map((dataset, i) =>
        i === datasetIndex
          ? { ...dataset, documents: [...dataset.documents, document], lastModified: new Date().toISOString() }
          : dataset
      );
      return { ...state, datasets: updatedDatasets };
    }

    case 'REMOVE_DOCUMENT': {
      const { datasetIndex, documentId } = action.payload;
      const updatedDatasets = state.datasets.map((dataset, i) =>
        i === datasetIndex
          ? { ...dataset, documents: dataset.documents.filter(d => d.id !== documentId), lastModified: new Date().toISOString() }
          : dataset
      );
      return { ...state, datasets: updatedDatasets };
    }

    case 'UPDATE_SETTINGS':
      return { ...state, ...action.payload };

    case 'TOGGLE_THEME':
      return { ...state, theme: state.theme === 'light' ? 'dark' : 'light' };

    case 'UPDATE_COST_TRACKING': {
      const { tokens, cost } = action.payload;
      return {
        ...state,
        costTracking: {
          totalTokensUsed: state.costTracking.totalTokensUsed + tokens,
          totalCost: state.costTracking.totalCost + cost,
          sessionsRun: state.costTracking.sessionsRun + 1
        }
      };
    }

    default:
      return state;
  }
}

export const useDatasetManager = () => {
  // Use initializer function (3rd arg) so each hook instance gets fresh timestamps
  const [config, dispatch] = useReducer(datasetReducer, null, createDefaultConfig);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', config.theme === 'dark');
  }, [config.theme]);

  return [config, dispatch];
};

export default useDatasetManager;