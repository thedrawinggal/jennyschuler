<?php get_header(); ?>

<div id="content" class="blog container padded">

    <div class="columns">
      <div class="column col-75">
        <h1 class="page-title"><?php single_term_title(); ?></h1>
        <header class="header">
        <div class="archive-meta"><?php if ( '' != the_archive_description() ) { echo esc_html( the_archive_description() ); } ?></div>
        </header>
        <?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
        <?php get_template_part( 'entry-summary' ); ?>
        <?php endwhile; endif; ?>
        <?php get_template_part( 'nav', 'below' ); ?>
      </div>
      <div class="column col-25">
        <?php get_sidebar(); ?>
      </div>
    </div>

</div>

<?php get_footer(); ?>
