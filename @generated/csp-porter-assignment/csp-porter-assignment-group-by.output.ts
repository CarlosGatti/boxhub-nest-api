import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspPorterAssignmentStatus } from '../prisma/csp-porter-assignment-status.enum';
import { Int } from '@nestjs/graphql';
import { CspPorterAssignmentCountAggregate } from './csp-porter-assignment-count-aggregate.output';
import { CspPorterAssignmentAvgAggregate } from './csp-porter-assignment-avg-aggregate.output';
import { CspPorterAssignmentSumAggregate } from './csp-porter-assignment-sum-aggregate.output';
import { CspPorterAssignmentMinAggregate } from './csp-porter-assignment-min-aggregate.output';
import { CspPorterAssignmentMaxAggregate } from './csp-porter-assignment-max-aggregate.output';

@ObjectType()
export class CspPorterAssignmentGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    positionId!: string;

    @Field(() => String, {nullable:false})
    inmateId!: string;

    @Field(() => CspPorterAssignmentStatus, {nullable:false})
    status!: keyof typeof CspPorterAssignmentStatus;

    @Field(() => Int, {nullable:false})
    lockVersion!: number;

    @Field(() => Date, {nullable:false})
    voluntaryParticipationConfirmedAt!: Date | string;

    @Field(() => Date, {nullable:false})
    assignedAt!: Date | string;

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

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => CspPorterAssignmentCountAggregate, {nullable:true})
    _count?: CspPorterAssignmentCountAggregate;

    @Field(() => CspPorterAssignmentAvgAggregate, {nullable:true})
    _avg?: CspPorterAssignmentAvgAggregate;

    @Field(() => CspPorterAssignmentSumAggregate, {nullable:true})
    _sum?: CspPorterAssignmentSumAggregate;

    @Field(() => CspPorterAssignmentMinAggregate, {nullable:true})
    _min?: CspPorterAssignmentMinAggregate;

    @Field(() => CspPorterAssignmentMaxAggregate, {nullable:true})
    _max?: CspPorterAssignmentMaxAggregate;
}
