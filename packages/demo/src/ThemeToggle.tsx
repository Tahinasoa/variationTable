import { Moon, Sun } from 'lucide-react';

export const ThemeToggle = ({
  isDark,
  setIsDark,
}: {
  isDark: boolean;
  setIsDark: (isDark: boolean) => void;
}) => {
  const styles = {
    button: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      padding: '10px 16px',
      margin: '0 0 12px',
      cursor: 'pointer',
      fontSize: '13px',
      fontWeight: 600,
      borderRadius: '8px',
      border: '1px solid',
      transition: 'all 0.2s ease',
      backgroundColor: isDark ? '#334155' : '#ffffff',
      color: isDark ? '#f1f5f9' : '#374151',
      borderColor: isDark ? '#475569' : '#d1d5db',
      boxShadow: isDark
        ? '0 2px 8px rgba(0, 0, 0, 0.35)'
        : '0 2px 8px rgba(15, 23, 42, 0.08)',
    },
  };

  return (
    <button style={styles.button} onClick={() => setIsDark(!isDark)}>
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
      <span>{isDark ? 'Switch to Light' : 'Switch to Dark'}</span>
    </button>
  );
};