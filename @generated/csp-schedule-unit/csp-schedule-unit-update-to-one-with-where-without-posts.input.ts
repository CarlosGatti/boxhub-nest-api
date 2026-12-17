import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitUpdateWithoutPostsInput } from './csp-schedule-unit-update-without-posts.input';

@InputType()
export class CspScheduleUnitUpdateToOneWithWhereWithoutPostsInput {

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;

    @Field(() => CspScheduleUnitUpdateWithoutPostsInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutPostsInput)
    data!: CspScheduleUnitUpdateWithoutPostsInput;
}
