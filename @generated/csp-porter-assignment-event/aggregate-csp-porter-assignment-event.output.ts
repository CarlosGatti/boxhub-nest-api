import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspPorterAssignmentEventCountAggregate } from './csp-porter-assignment-event-count-aggregate.output';
import { CspPorterAssignmentEventAvgAggregate } from './csp-porter-assignment-event-avg-aggregate.output';
import { CspPorterAssignmentEventSumAggregate } from './csp-porter-assignment-event-sum-aggregate.output';
import { CspPorterAssignmentEventMinAggregate } from './csp-porter-assignment-event-min-aggregate.output';
import { CspPorterAssignmentEventMaxAggregate } from './csp-porter-assignment-event-max-aggregate.output';

@ObjectType()
export class AggregateCspPorterAssignmentEvent {

    @Field(() => CspPorterAssignmentEventCountAggregate, {nullable:true})
    _count?: CspPorterAssignmentEventCountAggregate;

    @Field(() => CspPorterAssignmentEventAvgAggregate, {nullable:true})
    _avg?: CspPorterAssignmentEventAvgAggregate;

    @Field(() => CspPorterAssignmentEventSumAggregate, {nullable:true})
    _sum?: CspPorterAssignmentEventSumAggregate;

    @Field(() => CspPorterAssignmentEventMinAggregate, {nullable:true})
    _min?: CspPorterAssignmentEventMinAggregate;

    @Field(() => CspPorterAssignmentEventMaxAggregate, {nullable:true})
    _max?: CspPorterAssignmentEventMaxAggregate;
}
