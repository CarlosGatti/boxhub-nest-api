import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspScheduleUnit } from '../csp-schedule-unit/csp-schedule-unit.model';
import { CspSchedulePost } from '../csp-schedule-post/csp-schedule-post.model';
import { CspScheduleShiftTemplate } from '../csp-schedule-shift-template/csp-schedule-shift-template.model';

@ObjectType()
export class CspCoverageRule {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    postId!: string;

    @Field(() => String, {nullable:false})
    shiftTemplateId!: string;

    @Field(() => Int, {nullable:true})
    weekday!: number | null;

    @Field(() => Int, {nullable:false})
    requiredCount!: number;

    @Field(() => Date, {nullable:false})
    effectiveFrom!: Date;

    @Field(() => Date, {nullable:true})
    effectiveTo!: Date | null;

    @Field(() => Boolean, {nullable:false,defaultValue:false})
    needsReview!: boolean;

    @Field(() => Int, {nullable:false,defaultValue:1})
    version!: number;

    @Field(() => CspScheduleUnit, {nullable:false})
    unit?: CspScheduleUnit;

    @Field(() => CspSchedulePost, {nullable:false})
    post?: CspSchedulePost;

    @Field(() => CspScheduleShiftTemplate, {nullable:false})
    shiftTemplate?: CspScheduleShiftTemplate;
}
