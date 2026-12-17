import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@InputType()
export class CspScheduleUnitMemberUnitIdUserIdCompoundUniqueInput {

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => Int, {nullable:false})
    userId!: number;
}
