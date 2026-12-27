import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { CspPorterAssignmentStatus } from '../prisma/csp-porter-assignment-status.enum';
import { Int } from '@nestjs/graphql';
import { CspOperationsFacility } from '../csp-operations-facility/csp-operations-facility.model';
import { CspPorterPosition } from '../csp-porter-position/csp-porter-position.model';
import { CspInmate } from '../csp-inmate/csp-inmate.model';
import { User } from '../user/user.model';
import { CspPorterAssignmentEvent } from '../csp-porter-assignment-event/csp-porter-assignment-event.model';
import { CspPorterAssignmentCount } from './csp-porter-assignment-count.output';

@ObjectType()
export class CspPorterAssignment {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    positionId!: string;

    @Field(() => String, {nullable:false})
    inmateId!: string;

    @Field(() => CspPorterAssignmentStatus, {nullable:false,defaultValue:'ACTIVE'})
    status!: keyof typeof CspPorterAssignmentStatus;

    @Field(() => Int, {nullable:false,defaultValue:0})
    lockVersion!: number;

    @Field(() => Date, {nullable:false})
    voluntaryParticipationConfirmedAt!: Date;

    @Field(() => Date, {nullable:false})
    assignedAt!: Date;

    @Field(() => Date, {nullable:true})
    endedAt!: Date | null;

    @Field(() => Int, {nullable:false})
    assignedByUserId!: number;

    @Field(() => Int, {nullable:true})
    endedByUserId!: number | null;

    @Field(() => String, {nullable:true})
    endReason!: string | null;

    @Field(() => String, {nullable:true})
    administrativeNote!: string | null;

    @Field(() => String, {nullable:true})
    replacesAssignmentId!: string | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => CspOperationsFacility, {nullable:false})
    facility?: CspOperationsFacility;

    @Field(() => CspPorterPosition, {nullable:false})
    position?: CspPorterPosition;

    @Field(() => CspInmate, {nullable:false})
    inmate?: CspInmate;

    @Field(() => User, {nullable:false})
    assignedBy?: User;

    @Field(() => User, {nullable:true})
    endedBy?: User | null;

    @Field(() => CspPorterAssignment, {nullable:true})
    replacesAssignment?: CspPorterAssignment | null;

    @Field(() => [CspPorterAssignment], {nullable:true})
    replacementFor?: Array<CspPorterAssignment>;

    @Field(() => [CspPorterAssignmentEvent], {nullable:true})
    events?: Array<CspPorterAssignmentEvent>;

    @Field(() => CspPorterAssignmentCount, {nullable:false})
    _count?: CspPorterAssignmentCount;
}
