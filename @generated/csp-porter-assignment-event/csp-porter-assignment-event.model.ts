import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { CspPorterAssignmentEventType } from '../prisma/csp-porter-assignment-event-type.enum';
import { CspPorterAssignmentStatus } from '../prisma/csp-porter-assignment-status.enum';
import { Int } from '@nestjs/graphql';
import { CspPorterAssignment } from '../csp-porter-assignment/csp-porter-assignment.model';
import { User } from '../user/user.model';

@ObjectType()
export class CspPorterAssignmentEvent {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    assignmentId!: string;

    @Field(() => CspPorterAssignmentEventType, {nullable:false})
    eventType!: keyof typeof CspPorterAssignmentEventType;

    @Field(() => CspPorterAssignmentStatus, {nullable:true})
    previousStatus!: keyof typeof CspPorterAssignmentStatus | null;

    @Field(() => CspPorterAssignmentStatus, {nullable:true})
    newStatus!: keyof typeof CspPorterAssignmentStatus | null;

    @Field(() => Int, {nullable:false})
    actorUserId!: number;

    @Field(() => Date, {nullable:false})
    occurredAt!: Date;

    @Field(() => String, {nullable:true})
    reason!: string | null;

    @Field(() => String, {nullable:true})
    administrativeNote!: string | null;

    @Field(() => CspPorterAssignment, {nullable:false})
    assignment?: CspPorterAssignment;

    @Field(() => User, {nullable:false})
    actor?: User;
}
