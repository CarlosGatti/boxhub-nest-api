import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionUpdateManyMutationInput } from './csp-porter-calendar-exception-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspPorterCalendarExceptionWhereInput } from './csp-porter-calendar-exception-where.input';

@ArgsType()
export class UpdateManyCspPorterCalendarExceptionArgs {

    @Field(() => CspPorterCalendarExceptionUpdateManyMutationInput, {nullable:false})
    @Type(() => CspPorterCalendarExceptionUpdateManyMutationInput)
    data!: CspPorterCalendarExceptionUpdateManyMutationInput;

    @Field(() => CspPorterCalendarExceptionWhereInput, {nullable:true})
    @Type(() => CspPorterCalendarExceptionWhereInput)
    where?: CspPorterCalendarExceptionWhereInput;
}
