import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@InputType()
export class CspScheduleRevisionScheduleMonthIdVersionCompoundUniqueInput {

    @Field(() => String, {nullable:false})
    scheduleMonthId!: string;

    @Field(() => Int, {nullable:false})
    version!: number;
}
