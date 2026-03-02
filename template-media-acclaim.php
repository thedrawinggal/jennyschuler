<?php
/* Template Name: Media - Acclaim */
?>

<?php get_header(); ?>

<div id="content" class="media">
	<div class="container padded">

		<h1 class="page-title">Media / <?php the_title(); ?></h1>

		<!-- Acclaim -->
		<div class="columns">
			<div class="column col-25">
				<?php get_template_part('components/common-components/media-nav'); ?>
			</div>
			<div class="column col-75">
				<?php get_template_part('components/common-components/acclaim'); ?>
			</div>
		</div>

	</div>
</div>

<?php get_footer(); ?>
