<?php get_header(); ?>

<div id="content" class="blog-entry container">

    <div class="columns">
        <div class="column col-70">
          <h1 class="page-title"><?php the_title(); ?></h1>
          <header class="header">
          <h1 class="entry-title"><?php single_term_title(); ?></h1>
          <div class="archive-meta"><?php if ( '' != the_archive_description() ) { echo esc_html( the_archive_description() ); } ?></div>
          </header>
          <?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
          <?php get_template_part( 'entry' ); ?>
          <?php endwhile; endif; ?>
          <?php get_template_part( 'nav', 'below' ); ?>
        </div>
      </div>

</div>

<?php get_sidebar(); ?>
<?php get_footer(); ?>
