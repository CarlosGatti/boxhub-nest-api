import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionUpdateWithoutChildRevisionsInput } from './csp-schedule-revision-update-without-child-revisions.input';

@InputType()
export class CspScheduleRevisionUpdateToOneWithWhereWithoutChildRevisionsInput {

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    where?: CspScheduleRevisionWhereInput;

    @Field(() => CspScheduleRevisionUpdateWithoutChildRevisionsInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateWithoutChildRevisionsInput)
    data!: CspScheduleRevisionUpdateWithoutChildRevisionsInput;
}
