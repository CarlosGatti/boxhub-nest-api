import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionWhereInput } from './csp-porter-calendar-exception-where.input';
import { Type } from 'class-transformer';
import { CspPorterCalendarExceptionOrderByWithRelationInput } from './csp-porter-calendar-exception-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspPorterCalendarExceptionWhereUniqueInput } from './csp-porter-calendar-exception-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspPorterCalendarExceptionScalarFieldEnum } from './csp-porter-calendar-exception-scalar-field.enum';

@ArgsType()
export class FindFirstCspPorterCalendarExceptionOrThrowArgs {

    @Field(() => CspPorterCalendarExceptionWhereInput, {nullable:true})
    @Type(() => CspPorterCalendarExceptionWhereInput)
    where?: CspPorterCalendarExceptionWhereInput;

    @Field(() => [CspPorterCalendarExceptionOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspPorterCalendarExceptionOrderByWithRelationInput>;

    @Field(() => CspPorterCalendarExceptionWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspPorterCalendarExceptionWhereUniqueInput, 'id' | 'calendarId_date'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspPorterCalendarExceptionScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspPorterCalendarExceptionScalarFieldEnum>;
}
