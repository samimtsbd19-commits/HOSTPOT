FROM php:8.2-apache

# Install PHP extensions
RUN apt-get update && apt-get install -y \
    libpng-dev libjpeg-dev libfreetype6-dev \
    libzip-dev libicu-dev libonig-dev \
    zip unzip git curl \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install gd pdo pdo_mysql zip intl mbstring opcache curl \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

# Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Apache config - enable rewrite & headers
RUN a2enmod rewrite headers

# Custom Apache config
RUN echo '<Directory /var/www/html>\n\
    AllowOverride All\n\
    Require all granted\n\
</Directory>\n\
\n\
# Block access to sensitive files\n\
<FilesMatch "^\\.(env|git)">\n\
    Require all denied\n\
</FilesMatch>\n\
\n\
# Block access to config directory from web\n\
<DirectoryMatch "/config/">\n\
    Require all denied\n\
</DirectoryMatch>' > /etc/apache2/conf-available/skynity.conf \
    && a2enconf skynity

# Copy application
COPY . /var/www/html/
WORKDIR /var/www/html

# Install PHP dependencies
RUN composer install --no-dev --optimize-autoloader 2>/dev/null || true

# Create required directories
RUN mkdir -p storage/logs storage/cache storage/sessions assets/uploads

# Set permissions
RUN chown -R www-data:www-data /var/www/html \
    && chmod -R 775 storage/ \
    && chmod -R 775 assets/uploads/

# PHP production configuration
RUN echo "display_errors=Off\n\
log_errors=On\n\
error_log=/var/log/php_errors.log\n\
expose_php=Off\n\
upload_max_filesize=10M\n\
post_max_size=12M\n\
memory_limit=256M\n\
max_execution_time=60\n\
session.cookie_httponly=1\n\
session.cookie_secure=1\n\
session.use_strict_mode=1\n\
session.cookie_samesite=Strict" > /usr/local/etc/php/conf.d/production.ini

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
    CMD curl -f http://localhost/ || exit 1

CMD ["apache2-foreground"]
