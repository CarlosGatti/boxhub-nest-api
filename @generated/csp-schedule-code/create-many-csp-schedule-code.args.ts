import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleCodeCreateManyInput } from './csp-schedule-code-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspScheduleCodeArgs {

    @Field(() => [CspScheduleCodeCreateManyInput], {nullable:false})
    @Type(() => CspScheduleCodeCreateManyInput)
    data!: Array<CspScheduleCodeCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
