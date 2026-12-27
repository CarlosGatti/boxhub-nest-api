import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspDeescalationStatus } from '../prisma/csp-deescalation-status.enum';
import { Int } from '@nestjs/graphql';
import { CspDeescalationRequestCountAggregate } from './csp-deescalation-request-count-aggregate.output';
import { CspDeescalationRequestAvgAggregate } from './csp-deescalation-request-avg-aggregate.output';
import { CspDeescalationRequestSumAggregate } from './csp-deescalation-request-sum-aggregate.output';
import { CspDeescalationRequestMinAggregate } from './csp-deescalation-request-min-aggregate.output';
import { CspDeescalationRequestMaxAggregate } from './csp-deescalation-request-max-aggregate.output';

@ObjectType()
export class CspDeescalationRequestGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => String, {nullable:false})
    publicId!: string;

    @Field(() => String, {nullable:false})
    inmateId!: string;

    @Field(() => CspDeescalationStatus, {nullable:false})
    status!: keyof typeof CspDeescalationStatus;

    @Field(() => Int, {nullable:false})
    lockVersion!: number;

    @Field(() => Date, {nullable:false})
    requestedAt!: Date | string;

    @Field(() => Int, {nullable:false})
    requestedByUserId!: number;

    @Field(() => String, {nullable:true})
    assignedTeamLabel?: string;

    @Field(() => Date, {nullable:true})
    reviewedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    completedAt?: Date | string;

    @Field(() => String, {nullable:true})
    administrativeNote?: string;

    @Field(() => String, {nullable:true})
    createdShiftCode?: string;

    @Field(() => String, {nullable:true})
    responsibleTeamLabel?: string;

    @Field(() => CspDeescalationRequestCountAggregate, {nullable:true})
    _count?: CspDeescalationRequestCountAggregate;

    @Field(() => CspDeescalationRequestAvgAggregate, {nullable:true})
    _avg?: CspDeescalationRequestAvgAggregate;

    @Field(() => CspDeescalationRequestSumAggregate, {nullable:true})
    _sum?: CspDeescalationRequestSumAggregate;

    @Field(() => CspDeescalationRequestMinAggregate, {nullable:true})
    _min?: CspDeescalationRequestMinAggregate;

    @Field(() => CspDeescalationRequestMaxAggregate, {nullable:true})
    _max?: CspDeescalationRequestMaxAggregate;
}
