import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspPorterCalendarExceptionWhereInput } from './csp-porter-calendar-exception-where.input';
import { Type } from 'class-transformer';
import { CspPorterCalendarExceptionOrderByWithRelationInput } from './csp-porter-calendar-exception-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspPorterCalendarExceptionWhereUniqueInput } from './csp-porter-calendar-exception-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspPorterCalendarExceptionCountAggregateInput } from './csp-porter-calendar-exception-count-aggregate.input';
import { CspPorterCalendarExceptionAvgAggregateInput } from './csp-porter-calendar-exception-avg-aggregate.input';
import { CspPorterCalendarExceptionSumAggregateInput } from './csp-porter-calendar-exception-sum-aggregate.input';
import { CspPorterCalendarExceptionMinAggregateInput } from './csp-porter-calendar-exception-min-aggregate.input';
import { CspPorterCalendarExceptionMaxAggregateInput } from './csp-porter-calendar-exception-max-aggregate.input';

@ArgsType()
export class CspPorterCalendarExceptionAggregateArgs {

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

    @Field(() => CspPorterCalendarExceptionCountAggregateInput, {nullable:true})
    _count?: CspPorterCalendarExceptionCountAggregateInput;

    @Field(() => CspPorterCalendarExceptionAvgAggregateInput, {nullable:true})
    _avg?: CspPorterCalendarExceptionAvgAggregateInput;

    @Field(() => CspPorterCalendarExceptionSumAggregateInput, {nullable:true})
    _sum?: CspPorterCalendarExceptionSumAggregateInput;

    @Field(() => CspPorterCalendarExceptionMinAggregateInput, {nullable:true})
    _min?: CspPorterCalendarExceptionMinAggregateInput;

    @Field(() => CspPorterCalendarExceptionMaxAggregateInput, {nullable:true})
    _max?: CspPorterCalendarExceptionMaxAggregateInput;
}
