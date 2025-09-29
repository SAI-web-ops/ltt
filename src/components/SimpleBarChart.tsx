import { Box, Paper, Typography } from '@mui/material';
import { useMemo } from 'react';

interface ChartData {
  date: string;
  count: number;
}

interface SimpleBarChartProps {
  data: ChartData[];
  title?: string;
}

export default function SimpleBarChart({ data, title }: SimpleBarChartProps) {
  const maxValue = useMemo(() => Math.max(...data.map(d => d.count), 1), [data]);
  
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <Paper elevation={1} sx={{ p: 2, height: '100%' }}>
      {title && (
        <Typography variant="subtitle1" gutterBottom>
          {title}
        </Typography>
      )}
      
      <Box sx={{ height: 200, position: 'relative' }}>
        {/* Y-axis */}
        <Box
          sx={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 30,
            width: 30,
            display: 'flex',
            flexDirection: 'column-reverse',
            alignItems: 'flex-end',
            pr: 1
          }}
        >
          {Array.from({ length: 6 }, (_, i) => (
            <Typography
              key={i}
              variant="caption"
              color="text.secondary"
              sx={{ height: '16.66%', display: 'flex', alignItems: 'center' }}
            >
              {Math.round((maxValue * i) / 5)}
            </Typography>
          ))}
        </Box>

        {/* Chart area */}
        <Box
          sx={{
            ml: 4,
            mr: 1,
            height: 170,
            display: 'flex',
            alignItems: 'flex-end',
            gap: 1,
            borderLeft: '1px solid',
            borderBottom: '1px solid',
            borderColor: 'divider',
            pl: 1,
            pb: 1
          }}
        >
          {data.slice(-14).map((item) => {
            const height = (item.count / maxValue) * 150;
            return (
              <Box
                key={item.date}
                sx={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  minWidth: 20
                }}
              >
                <Box
                  sx={{
                    width: '100%',
                    height: height || 2,
                    backgroundColor: 'primary.main',
                    borderRadius: '2px 2px 0 0',
                    mb: 0.5,
                    transition: 'height 0.3s ease'
                  }}
                  title={`${formatDate(item.date)}: ${item.count} faults`}
                />
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{
                    transform: 'rotate(-45deg)',
                    transformOrigin: 'center',
                    fontSize: '0.7rem',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {formatDate(item.date)}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Paper>
  );
}