
<?php get_header(); ?>

<div id="content" class="blog container padded">

	<div class="columns">
		<div class="column col-75">
			<h1 class="page-title">Blog</h1>
			<div>
				<?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
					<?php get_template_part( 'entry-summary' ); ?>
					<?php comments_template(); ?>
				<?php endwhile; endif; ?>
				<?php get_template_part( 'nav', 'below' ); ?>
			</div>
		</div>
		<div class="column col-25">
			<?php get_sidebar(); ?>
		</div>
</div>

</div>

<?php get_footer(); ?>
