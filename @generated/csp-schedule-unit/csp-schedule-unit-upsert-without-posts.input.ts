import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitUpdateWithoutPostsInput } from './csp-schedule-unit-update-without-posts.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateWithoutPostsInput } from './csp-schedule-unit-create-without-posts.input';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';

@InputType()
export class CspScheduleUnitUpsertWithoutPostsInput {

    @Field(() => CspScheduleUnitUpdateWithoutPostsInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutPostsInput)
    update!: CspScheduleUnitUpdateWithoutPostsInput;

    @Field(() => CspScheduleUnitCreateWithoutPostsInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateWithoutPostsInput)
    create!: CspScheduleUnitCreateWithoutPostsInput;

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;
}
