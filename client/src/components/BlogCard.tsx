import { Card, CardContent, Typography, Button } from "@mui/material";
import { styled } from "@mui/material/styles";

interface BlogCardProps {
  title: string;
  content: string;
  author?: string;
  onEdit?: () => void;
  onDelete?: () => void;
}

const StyledCard = styled(Card)(() => ({
  marginBottom: "20px",
  padding: "10px",
}));

export default function BlogCard({
  title,
  content,
  author,
  onEdit,
  onDelete,
}: BlogCardProps) {
  return (
    <StyledCard>
      <CardContent>
        <Typography variant="h5" fontWeight="bold">
          {title}
        </Typography>

        <Typography variant="body1" sx={{ mt: 1 }}>
          {content}
        </Typography>

        {author && (
          <Typography variant="caption" color="gray" sx={{ mt: 1, display: "block" }}>
            Author: {author}
          </Typography>
        )}

        <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
          {onEdit && (
            <Button variant="contained" color="primary" onClick={onEdit}>
              Edit
            </Button>
          )}
          {onDelete && (
            <Button variant="contained" color="error" onClick={onDelete}>
              Delete
            </Button>
          )}
        </div>
      </CardContent>
    </StyledCard>
  );
}
