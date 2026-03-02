<?php
/* Template Name: Media - Videos */
?>

<?php get_header(); ?>

<div id="content" class="media">
	<div class="container padded">

		<h1 class="page-title">Media / <?php the_title(); ?></h1>

		<!-- VIDEOS -->
		<div class="columns">
			<div class="column col-25">
				<?php get_template_part('components/common-components/media-nav'); ?>
			</div>
			<div class="column col-75">
				<?php if( have_rows('videos') ): ?>
						<div class="columns media-videos children-reveal">
								<?php while( have_rows('videos') ): the_row(); ?>

									<div class="column col-60 children-reveal-child">
										<div class="video-embed">
											<?php
												$iframe = get_sub_field('video');
												echo $iframe;
												?>
										</div>
									</div>
									<div class="column col-40 children-reveal-child">
										<div class="video-info">
											<?php if( have_rows('video_info') ): ?>
												<?php while( have_rows('video_info') ): the_row(); ?>
													<?php
														$title = get_sub_field('title');
														$subtitle = get_sub_field('subtitle');
														$date = get_sub_field('date');
														$desc = get_sub_field('desc');
													?>
													<h2 class="title"><?php echo $title ?></h2>
													<?php if($subtitle || $date): ?>
														<h5 class="subtitle">
															<?php echo $subtitle ?>
														</h5>
														<div class="date">
															<?php echo $date; ?>
														</div>
													<?php endif; ?>
													<?php if($desc): ?>
														<div class="desc">
															<?php echo $desc; ?>
														</div>
													<?php endif; ?>
												<?php endwhile; ?>
											<?php endif; ?>
										</div>
									</div>

							<?php endwhile; ?>
					</div>
				<?php endif; ?>
			</div>
		</div>

	</div>
</div>

<?php get_footer(); ?>
