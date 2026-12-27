import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class CspPorterCalendarExceptionAvgAggregate {

    @Field(() => Float, {nullable:true})
    createdByUserId?: number;
}
