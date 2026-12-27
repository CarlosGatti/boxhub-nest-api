import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { CspFacilityRole } from '../prisma/csp-facility-role.enum';

@ObjectType()
export class CspFacilityMemberMaxAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    facilityId?: string;

    @Field(() => Int, {nullable:true})
    userId?: number;

    @Field(() => CspFacilityRole, {nullable:true})
    role?: keyof typeof CspFacilityRole;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
