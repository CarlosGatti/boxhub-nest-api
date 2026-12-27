import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspPorterAssignmentEventType } from '../prisma/csp-porter-assignment-event-type.enum';
import { CspPorterAssignmentStatus } from '../prisma/csp-porter-assignment-status.enum';
import { Int } from '@nestjs/graphql';
import { CspPorterAssignmentEventCountAggregate } from './csp-porter-assignment-event-count-aggregate.output';
import { CspPorterAssignmentEventAvgAggregate } from './csp-porter-assignment-event-avg-aggregate.output';
import { CspPorterAssignmentEventSumAggregate } from './csp-porter-assignment-event-sum-aggregate.output';
import { CspPorterAssignmentEventMinAggregate } from './csp-porter-assignment-event-min-aggregate.output';
import { CspPorterAssignmentEventMaxAggregate } from './csp-porter-assignment-event-max-aggregate.output';

@ObjectType()
export class CspPorterAssignmentEventGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    assignmentId!: string;

    @Field(() => CspPorterAssignmentEventType, {nullable:false})
    eventType!: keyof typeof CspPorterAssignmentEventType;

    @Field(() => CspPorterAssignmentStatus, {nullable:true})
    previousStatus?: keyof typeof CspPorterAssignmentStatus;

    @Field(() => CspPorterAssignmentStatus, {nullable:true})
    newStatus?: keyof typeof CspPorterAssignmentStatus;

    @Field(() => Int, {nullable:false})
    actorUserId!: number;

    @Field(() => Date, {nullable:false})
    occurredAt!: Date | string;

    @Field(() => String, {nullable:true})
    reason?: string;

    @Field(() => String, {nullable:true})
    administrativeNote?: string;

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
