import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionCreateManyInput } from './csp-porter-calendar-exception-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspPorterCalendarExceptionArgs {

    @Field(() => [CspPorterCalendarExceptionCreateManyInput], {nullable:false})
    @Type(() => CspPorterCalendarExceptionCreateManyInput)
    data!: Array<CspPorterCalendarExceptionCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
