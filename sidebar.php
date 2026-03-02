<aside id="sidebar" class="sidebar">
  <?php if ( is_active_sidebar( 'primary-widget-area' ) ) : ?>
    <div id="primary" class="widget-area">
      <ul class="sidebar-content">
      <?php dynamic_sidebar( 'primary-widget-area' ); ?>
      </ul>
      <a href="<?php echo get_permalink( get_option( 'page_for_posts' ) ); ?>"><h3 class="all-link">All Blog Posts</h3></a>
    </div>
  <?php endif; ?>
</aside>
