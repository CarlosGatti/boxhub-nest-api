import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspPorterAssignmentStatus } from '../prisma/csp-porter-assignment-status.enum';
import { Int } from '@nestjs/graphql';

@InputType()
export class CspPorterAssignmentCreateManyInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    positionId!: string;

    @Field(() => String, {nullable:false})
    inmateId!: string;

    @Field(() => CspPorterAssignmentStatus, {nullable:true})
    status?: keyof typeof CspPorterAssignmentStatus;

    @Field(() => Int, {nullable:true})
    lockVersion?: number;

    @Field(() => Date, {nullable:false})
    voluntaryParticipationConfirmedAt!: Date | string;

    @Field(() => Date, {nullable:true})
    assignedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    endedAt?: Date | string;

    @Field(() => Int, {nullable:false})
    assignedByUserId!: number;

    @Field(() => Int, {nullable:true})
    endedByUserId?: number;

    @Field(() => String, {nullable:true})
    endReason?: string;

    @Field(() => String, {nullable:true})
    administrativeNote?: string;

    @Field(() => String, {nullable:true})
    replacesAssignmentId?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
