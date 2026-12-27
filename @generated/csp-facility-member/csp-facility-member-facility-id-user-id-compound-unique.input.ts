import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@InputType()
export class CspFacilityMemberFacilityIdUserIdCompoundUniqueInput {

    @Field(() => String, {nullable:false})
    facilityId!: string;

    @Field(() => Int, {nullable:false})
    userId!: number;
}
