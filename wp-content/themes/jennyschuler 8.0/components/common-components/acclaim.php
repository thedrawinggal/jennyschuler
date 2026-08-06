<?php if( have_rows('acclaim_repeater') ): ?>
  <!-- ACCLAIM -->
  <div class="container acclaim children-reveal">
    <!-- <div class="section-title center children-reveal-child">
      <h4>Acclaim</h4>
    </div> -->
  <?php while( have_rows('acclaim_repeater') ): the_row(); ?>
  <?php
				      $type = get_sub_field('type');
					  $role = get_sub_field('role');
					  $company = get_sub_field('company');
				      $quote = get_sub_field('quote');
				      $source = get_sub_field('source');
				      $quote_link = get_sub_field('quote_link');
				      $interview_snippet = get_sub_field('interview_snippet');
				      $interview_link = get_sub_field('interview_link');
				    ?>
				      <?php if($type == 'quote'): ?>
				      <div class="quote children-reveal-child">

				        <?php if($quote_link): ?><a href="<?php echo $quote_link ?>" target="_blank"><?php endif; ?>
				        <div class="quote-inner">
							<?php if($company): ?>
								<div class="quote-label">
									<span><?php echo $company ?></span>
								</div>
				          	<?php endif; ?>
							<?php if($role): ?>
				              <h3 class="role">
				                <?php echo $role ?>
				              </h3>
				          	<?php endif; ?>
							  
				          	<h3 class="sm">
								<?php echo $quote ?>
							</h3>
				          <?php if($source): ?>
				              <h4 class="publication">
				                – <?php echo $source ?>
				              </h4>
				          <?php endif; ?>
				        </div>
				        <?php if($quote_link): ?></a><?php endif; ?>
				      </div>
				    <?php else: ?>
				      <div class="quote single-reveal">
				        <a href="<?php echo $interview_link ?>" target="_blank">
				        <div class="quote-inner">
									<div class="interview-label">
										<span>Interview with <?php echo $source ?></span>
									</div>
				          <h3 class="sm">
										<?php echo $interview_snippet ?>
									</h3>
				          <h4>Read On ></h4>
				        </div>
				        </a>
				      </div>
				      <?php endif; ?>

<?php endwhile; ?>
  </div>

<?php endif; ?>
