import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleAssignmentCreateManyPostInput } from './csp-schedule-assignment-create-many-post.input';
import { Type } from 'class-transformer';

@InputType()
export class CspScheduleAssignmentCreateManyPostInputEnvelope {

    @Field(() => [CspScheduleAssignmentCreateManyPostInput], {nullable:false})
    @Type(() => CspScheduleAssignmentCreateManyPostInput)
    data!: Array<CspScheduleAssignmentCreateManyPostInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
