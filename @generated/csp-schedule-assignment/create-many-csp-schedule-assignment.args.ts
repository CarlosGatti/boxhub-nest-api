import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleAssignmentCreateManyInput } from './csp-schedule-assignment-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspScheduleAssignmentArgs {

    @Field(() => [CspScheduleAssignmentCreateManyInput], {nullable:false})
    @Type(() => CspScheduleAssignmentCreateManyInput)
    data!: Array<CspScheduleAssignmentCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
