import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { CspHousingTierKind } from '../prisma/csp-housing-tier-kind.enum';
import { Int } from '@nestjs/graphql';
import { CspHousingDayroom } from '../csp-housing-dayroom/csp-housing-dayroom.model';
import { CspHousingCell } from '../csp-housing-cell/csp-housing-cell.model';
import { CspHousingTierCount } from './csp-housing-tier-count.output';

@ObjectType()
export class CspHousingTier {

    @Field(() => ID, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    dayroomId!: string;

    @Field(() => String, {nullable:false})
    code!: string;

    @Field(() => String, {nullable:false})
    label!: string;

    @Field(() => CspHousingTierKind, {nullable:false,defaultValue:'OTHER'})
    tierKind!: keyof typeof CspHousingTierKind;

    @Field(() => Int, {nullable:false,defaultValue:0})
    sortOrder!: number;

    @Field(() => Boolean, {nullable:false,defaultValue:true})
    active!: boolean;

    @Field(() => CspHousingDayroom, {nullable:false})
    dayroom?: CspHousingDayroom;

    @Field(() => [CspHousingCell], {nullable:true})
    cells?: Array<CspHousingCell>;

    @Field(() => CspHousingTierCount, {nullable:false})
    _count?: CspHousingTierCount;
}
