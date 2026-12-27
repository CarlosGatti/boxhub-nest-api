import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterWorkCalendarCreateManyInput } from './csp-porter-work-calendar-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspPorterWorkCalendarArgs {

    @Field(() => [CspPorterWorkCalendarCreateManyInput], {nullable:false})
    @Type(() => CspPorterWorkCalendarCreateManyInput)
    data!: Array<CspPorterWorkCalendarCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
