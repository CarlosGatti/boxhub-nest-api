import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateManyInput } from './csp-schedule-revision-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspScheduleRevisionArgs {

    @Field(() => [CspScheduleRevisionCreateManyInput], {nullable:false})
    @Type(() => CspScheduleRevisionCreateManyInput)
    data!: Array<CspScheduleRevisionCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
