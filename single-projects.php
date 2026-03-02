<?php
/* Template Name: Project */
?>

<?php get_header(); ?>

<?php
$sub_title = get_field('sub_title');
$left_content = get_field('left_content');
$project_image = $left_content['image'];
$project_buttons = $left_content['button_repeater'];
?>

<div id="content" class="project">

	<div class="container padded">
		<div class="columns">

			<div class="column col-30 single-reveal">
				<div class="project-content-left">
					<div class="back-link">
						<div class="link">
							<h5>
								<a href="<?php echo get_template_directory_uri(); ?>/projects">< Projects</a>
							</h5>
						</div>
					</div>

					<?php if( $project_image ): ?>
						<div class="project-image">
							<img src="<?php echo $project_image; ?>" />
						</div>
					<?php endif; ?>

					<div class="project-links">
						<?php if( have_rows('left_content') ): ?>
							<?php while( have_rows('left_content') ): the_row(); ?>
								<?php get_template_part('components/common-components/button-repeater'); ?>
								<?php get_template_part('components/common-components/document-repeater'); ?>
							<?php endwhile; ?>
						<?php endif; ?>
					</div>
				</div>
			</div>

			<div class="column col-70">
				<div class="project-content">

					<h1 class="project-title single-reveal">
						<?php the_title(); ?>
					</h1>

					<?php if($sub_title): ?>
						<h4 class="project-sub-title single-reveal">
							<?php echo $sub_title; ?>
						</h4>
					<?php endif; ?>

					<?php if( have_rows('main_content') ): ?>
				    <?php while( have_rows('main_content') ): the_row(); ?>
							<?php get_template_part('components/common-components/flexible-content'); ?>
				    <?php endwhile; ?>
					<?php endif; ?>

				</div>
			</div>

		</div>
	</div>

</div>


<?php get_footer(); ?>
