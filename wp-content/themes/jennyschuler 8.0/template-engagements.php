<?php
/* Template Name: Engagements */
?>

<?php get_header(); ?>

<div id="content" class="engagements flush-to-footer">

	<div class="container padded">

		<h1 class="page-title center">Engagements</h1>

		<?php $engagements = get_posts(array(
				'posts_per_page'	=> -1,
				'post_type'			=> 'engagements',
				'orderby' => 'menu_order',
				'order' => 'DEC'
			)); ?>

			<?php if( $engagements ): ?>
				<div class="current-container children-reveal">
				<?php foreach( $engagements as $post ): setup_postdata( $post ) ?>
					<?php
						//EVENT
						$image			= get_field('image');
						$image_sizing	= get_field('image_sizing');
						$title 			= get_field('title');
						$subtitle		= get_field('subtitle');
						$premier		= get_field('premier');
						$company		= get_field('company');
						$debut			= get_field('debut');
						$date 			= get_field('date');
						$role			= get_field('role');
						$cover			= get_field('cover');
						$venue			= get_field('venue');
						$address		= get_field('address');
						$desc 			= get_field('desc');
						$links			= get_field('links');
						$archive_date	= get_field('archive_date');
						$today 			= date('Ymd');
						?>
						<?php if( $today < $archive_date ): ?>
							<div class="current-engagement border children-reveal-child">
								<div class="columns">
									<?php if($image): ?>
										<div class="column col-40">
											<image style="object-fit: <?php echo $image_sizing; ?>;" src="<?php echo $image; ?>" />
										</div>
									<?php endif; ?>
									<div class="column <?php if($image): ?>col-60<?php else: ?>col-100<?php endif; ?>">
										<?php if($date): ?>
											<div class="date-2">
												<h4><?php echo $date; ?></h4>
											</div>
										<?php endif; ?>
										<div class='label-container'>
											<?php if($company): ?>
												<div class="company">
													<span><?php echo $company; ?></span>
												</div>
											<?php endif; ?>
											<?php if($premier): ?>
												<div class="premier">
													<span>Premier</span>
												</div>
											<?php endif; ?>
											<?php if($debut): ?>
												<div class="debut">
													<span>Company Debut</span>
												</div>
											<?php endif; ?>
										</div>
										<div class="title">
											<h1><?php echo $title; ?></h1>
										</div>
										<?php if($subtitle): ?>
											<div class="subtitle">
												<h4><?php echo $subtitle; ?><h4>
											</div>
										<?php endif; ?>
										<?php if($role): ?>
											<div class="role">
												<h4><?php echo $role; ?><?php if($cover): echo '*'; endif; ?><h4>
											</div>
										<?php endif; ?>
										<div class="divider-bottom"></div>
										
										<?php if($venue): ?>
											<div class="venue">
												<p><?php echo $venue; ?> <?php echo $address; ?></p>
											</div>
										<?php endif; ?>
										<?php if($desc): ?>
											<div class="desc">
												<?php echo $desc; ?>
											</div>
										<?php endif; ?>
										<?php get_template_part('components/common-components/button-repeater'); ?>
									</div>
								</div>
							</div>
						<?php endif; ?>
				<?php endforeach; ?>
				</div>
			<?php endif; ?>

			<?php if( $engagements ): ?>
				<div class="past-container">
					<?php 
					$printed_heading = false; // <-- add this
					foreach( $engagements as $post ): setup_postdata( $post ) ?>
						<?php
							//EVENT
							$image			= get_field('image');
							$current_season = get_field('current_season');
							$title 			= get_field('title');
							$subtitle		= get_field('subtitle');
							$premier		= get_field('premier');
							$company		= get_field('company');
							$debut			= get_field('debut');
							$date 			= get_field('date');
							$role			= get_field('role');
							$cover			= get_field('cover');
							$venue			= get_field('venue');
							$address		= get_field('address');
							$desc 			= get_field('desc');
							$links			= get_field('links');
							$display		= get_field('display');
							$archive_date	= get_field('archive_date');
							$archive_month 	= date("M", strtotime($archive_date));
							$archive_year 	= date("Y", strtotime($archive_date));
							$today 			= date('Ymd');
							?>
							<?php if( $display == true && $today >= $archive_date && $current_season == true ): 
								// Print heading only once, before the first qualifying item
								if ( ! $printed_heading ) {
									echo '<h6 class="single-reveal">Recently This Season</h6>';
									$printed_heading = true;
								}
							?>
									
									<div class="past-engagement single-reveal">
										<div class="columns">
											<div class="column col-50 border">
												<?php if($date): ?>
													<div class="date-2">
														<h4><?php echo $date; ?></h4>
													</div>
												<?php endif; ?>
												<div class='label-container'>
													<?php if($company): ?>
														<div class="company">
															<span><?php echo $company; ?></span>
														</div>
													<?php endif; ?>
													<?php if($premier): ?>
														<div class="premier">
															<span>Premier</span>
														</div>
													<?php endif; ?>
													<?php if($debut): ?>
														<div class="debut">
															<span>Company Debut</span>
														</div>
													<?php endif; ?>
												</div>
												<div class="title">
													<h2><?php echo $title; ?></h2>
												</div>
												<?php if($subtitle): ?>
													<div class="subtitle">
														<h4><?php echo $subtitle; ?><h4>
													</div>
												<?php endif; ?>
												<?php if($role): ?>
													<div class="role">
														<h4><?php echo $role; ?><?php if($cover): echo '*'; endif; ?><h4>
													</div>
												<?php endif; ?>
											</div>
											<div class="column col-50">
											<?php if($desc): ?>
												<div class="desc">
													<?php echo $desc; ?>
												</div>
												<?php get_template_part('components/common-components/button-repeater'); ?>
											<?php endif; ?>
											</div>
										</div>
									</div>

							<?php endif; ?>
					<?php endforeach; ?>
				</div>
			<?php endif; ?>

	</div>

	<div class="container-fluid past-seasons">

		<?php if( $engagements ): ?>
			<div class="container">
			<div class="past-container">
				<h6 class="">Select engagements from past seasons</h6>
				<?php foreach( $engagements as $post ): setup_postdata( $post ) ?>
					<?php
						//EVENT
						$image			= get_field('image');
						$current_season = get_field('current_season');
						$title 			= get_field('title');
						$subtitle		= get_field('subtitle');
						$premier		= get_field('premier');
						$company		= get_field('company');
						$debut			= get_field('debut');
						$date 			= get_field('date');
						$role			= get_field('role');
						$cover			= get_field('cover');
						$venue			= get_field('venue');
						$address		= get_field('address');
						$desc 			= get_field('desc');
						$links			= get_field('links');
						$display		= get_field('display');
						$archive_date	= get_field('archive_date');
						$archive_month 	= date("M", strtotime($archive_date));
						$archive_year 	= date("Y", strtotime($archive_date));
						$today 			= date('Ymd');
						?>
						<?php if( $display == true && $today >= $archive_date && $current_season == false ): ?>

							<div class="past-engagement-row single-reveal">

								<!-- Date -->
								<div class="past-event-date">
									<?php echo $archive_month; ?> / <?php echo $archive_year; ?>		
								</div>

								<div class="past-event-info">

									<!-- Role -->
									<div class="past-event-role">
										<?php echo $role; ?><?php if($cover): echo '*'; endif; ?>
									</div>

									<!-- Show -->
									<div class="past-event-title">
										<?php echo $title; ?>
									</div>

									<!-- Company -->
									<div class="past-event-company">
										<?php echo $company; ?>
									</div>

								</div>
								
							</div>

						<?php endif; ?>
				<?php endforeach; ?>
			</div>
			</div>
		<?php endif; ?>

	</div>							

</div>

<?php get_footer(); ?>