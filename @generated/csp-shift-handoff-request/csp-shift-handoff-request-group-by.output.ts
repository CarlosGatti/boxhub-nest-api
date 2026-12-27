import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspShiftHandoffRequestCountAggregate } from './csp-shift-handoff-request-count-aggregate.output';
import { CspShiftHandoffRequestMinAggregate } from './csp-shift-handoff-request-min-aggregate.output';
import { CspShiftHandoffRequestMaxAggregate } from './csp-shift-handoff-request-max-aggregate.output';

@ObjectType()
export class CspShiftHandoffRequestGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    handoffId!: string;

    @Field(() => String, {nullable:false})
    requestId!: string;

    @Field(() => CspShiftHandoffRequestCountAggregate, {nullable:true})
    _count?: CspShiftHandoffRequestCountAggregate;

    @Field(() => CspShiftHandoffRequestMinAggregate, {nullable:true})
    _min?: CspShiftHandoffRequestMinAggregate;

    @Field(() => CspShiftHandoffRequestMaxAggregate, {nullable:true})
    _max?: CspShiftHandoffRequestMaxAggregate;
}
