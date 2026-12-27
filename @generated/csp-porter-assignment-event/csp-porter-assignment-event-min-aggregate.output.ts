import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspPorterAssignmentEventType } from '../prisma/csp-porter-assignment-event-type.enum';
import { CspPorterAssignmentStatus } from '../prisma/csp-porter-assignment-status.enum';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspPorterAssignmentEventMinAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    assignmentId?: string;

    @Field(() => CspPorterAssignmentEventType, {nullable:true})
    eventType?: keyof typeof CspPorterAssignmentEventType;

    @Field(() => CspPorterAssignmentStatus, {nullable:true})
    previousStatus?: keyof typeof CspPorterAssignmentStatus;

    @Field(() => CspPorterAssignmentStatus, {nullable:true})
    newStatus?: keyof typeof CspPorterAssignmentStatus;

    @Field(() => Int, {nullable:true})
    actorUserId?: number;

    @Field(() => Date, {nullable:true})
    occurredAt?: Date | string;

    @Field(() => String, {nullable:true})
    reason?: string;

    @Field(() => String, {nullable:true})
    administrativeNote?: string;
}
