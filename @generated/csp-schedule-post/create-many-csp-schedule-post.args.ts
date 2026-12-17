import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspSchedulePostCreateManyInput } from './csp-schedule-post-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspSchedulePostArgs {

    @Field(() => [CspSchedulePostCreateManyInput], {nullable:false})
    @Type(() => CspSchedulePostCreateManyInput)
    data!: Array<CspSchedulePostCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
