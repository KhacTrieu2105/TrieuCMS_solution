import React from 'react';
import { API_URL, getAssetUrl } from '../../config';

const BlogDetail = ({ post }) => {
    if (!post) {
        return (
            <div className="blog-detail-loading">
                <div className="spinner"></div>
                <p>Đang tải nội dung...</p>
            </div>
        );
    }

    const {
        title,
        imageUrl,
        content,
        category,
        publishedAt,
        author
    } = post;

    const formattedDate = publishedAt
        ? new Date(publishedAt).toLocaleDateString("vi-VN", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        })
        : null;

    // Chuyển đường dẫn ảnh trong CKEditor thành đường dẫn đầy đủ
    const htmlContent = content
        ? content.replaceAll(
            'src="/uploads/',
            `src="${API_URL}/uploads/`
        )
        : "";

    return (
        <article className="blog-detail">

            {category && (
                <span className="blog-detail-category">
                    {category}
                </span>
            )}

            <h1 className="blog-detail-title">
                {title}
            </h1>

            <div className="blog-detail-meta">

                {author && (
                    <span>
                        <i className="bi bi-person"></i> {author}
                    </span>
                )}

                {formattedDate && (
                    <span>
                        <i className="bi bi-calendar3"></i> {formattedDate}
                    </span>
                )}

            </div>

            {imageUrl && (
                <div className="blog-detail-media">
                    <img
                        src={getAssetUrl(imageUrl)}
                        alt={title}
                    />
                </div>
            )}

            <div
                className="blog-content"
                dangerouslySetInnerHTML={{
                    __html: htmlContent
                }}
            />

        </article>
    );
};

export default BlogDetail;