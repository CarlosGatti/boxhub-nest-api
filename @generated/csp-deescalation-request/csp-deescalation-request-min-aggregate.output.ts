import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { CspDeescalationStatus } from '../prisma/csp-deescalation-status.enum';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspDeescalationRequestMinAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    facilityId?: string;

    @Field(() => String, {nullable:true})
    publicId?: string;

    @Field(() => String, {nullable:true})
    inmateId?: string;

    @Field(() => CspDeescalationStatus, {nullable:true})
    status?: keyof typeof CspDeescalationStatus;

    @Field(() => Int, {nullable:true})
    lockVersion?: number;

    @Field(() => Date, {nullable:true})
    requestedAt?: Date | string;

    @Field(() => Int, {nullable:true})
    requestedByUserId?: number;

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
}
