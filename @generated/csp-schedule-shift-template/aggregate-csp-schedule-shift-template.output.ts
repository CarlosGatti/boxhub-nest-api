import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateCountAggregate } from './csp-schedule-shift-template-count-aggregate.output';
import { CspScheduleShiftTemplateAvgAggregate } from './csp-schedule-shift-template-avg-aggregate.output';
import { CspScheduleShiftTemplateSumAggregate } from './csp-schedule-shift-template-sum-aggregate.output';
import { CspScheduleShiftTemplateMinAggregate } from './csp-schedule-shift-template-min-aggregate.output';
import { CspScheduleShiftTemplateMaxAggregate } from './csp-schedule-shift-template-max-aggregate.output';

@ObjectType()
export class AggregateCspScheduleShiftTemplate {

    @Field(() => CspScheduleShiftTemplateCountAggregate, {nullable:true})
    _count?: CspScheduleShiftTemplateCountAggregate;

    @Field(() => CspScheduleShiftTemplateAvgAggregate, {nullable:true})
    _avg?: CspScheduleShiftTemplateAvgAggregate;

    @Field(() => CspScheduleShiftTemplateSumAggregate, {nullable:true})
    _sum?: CspScheduleShiftTemplateSumAggregate;

    @Field(() => CspScheduleShiftTemplateMinAggregate, {nullable:true})
    _min?: CspScheduleShiftTemplateMinAggregate;

    @Field(() => CspScheduleShiftTemplateMaxAggregate, {nullable:true})
    _max?: CspScheduleShiftTemplateMaxAggregate;
}
