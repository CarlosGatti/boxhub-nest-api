import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionUpdateWithoutChildRevisionsInput } from './csp-schedule-revision-update-without-child-revisions.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateWithoutChildRevisionsInput } from './csp-schedule-revision-create-without-child-revisions.input';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';

@InputType()
export class CspScheduleRevisionUpsertWithoutChildRevisionsInput {

    @Field(() => CspScheduleRevisionUpdateWithoutChildRevisionsInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateWithoutChildRevisionsInput)
    update!: CspScheduleRevisionUpdateWithoutChildRevisionsInput;

    @Field(() => CspScheduleRevisionCreateWithoutChildRevisionsInput, {nullable:false})
    @Type(() => CspScheduleRevisionCreateWithoutChildRevisionsInput)
    create!: CspScheduleRevisionCreateWithoutChildRevisionsInput;

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    where?: CspScheduleRevisionWhereInput;
}
